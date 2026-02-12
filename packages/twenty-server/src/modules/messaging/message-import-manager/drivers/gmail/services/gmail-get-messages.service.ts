import { Injectable } from '@nestjs/common';

import { batchFetchImplementation } from '@jrmdayn/googleapis-batcher';
import { type gmail_v1 as gmailV1, google } from 'googleapis';
import { isDefined } from 'twenty-shared/utils';

import { OAuth2ClientManagerService } from 'src/modules/connected-account/oauth2-client-manager/services/oauth2-client-manager.service';
import { type ConnectedAccountWorkspaceEntity } from 'src/modules/connected-account/standard-objects/connected-account.workspace-entity';
import {
  type MessageChannelWorkspaceEntity,
  MessageFolderImportPolicy,
} from 'src/modules/messaging/common/standard-objects/message-channel.workspace-entity';
import { GmailMessagesImportErrorHandler } from 'src/modules/messaging/message-import-manager/drivers/gmail/services/gmail-messages-import-error-handler.service';
import { filterGmailMessagesByFolderPolicy } from 'src/modules/messaging/message-import-manager/drivers/gmail/utils/filter-gmail-messages-by-folder-policy.util';
import { parseAndFormatGmailMessage } from 'src/modules/messaging/message-import-manager/drivers/gmail/utils/parse-and-format-gmail-message.util';
import { type MessageWithParticipants } from 'src/modules/messaging/message-import-manager/types/message';

const GMAIL_BATCH_REQUEST_MAX_SIZE = 50;

@Injectable()
export class GmailGetMessagesService {
  constructor(
    private readonly oAuth2ClientManagerService: OAuth2ClientManagerService,
    private readonly gmailMessagesImportErrorHandler: GmailMessagesImportErrorHandler,
  ) {}

  async getMessages(
    messageIds: string[],
    connectedAccount: Pick<
      ConnectedAccountWorkspaceEntity,
      | 'provider'
      | 'accessToken'
      | 'refreshToken'
      | 'id'
      | 'handle'
      | 'handleAliases'
    >,
    messageChannel: Pick<
      MessageChannelWorkspaceEntity,
      'messageFolders' | 'messageFolderImportPolicy'
    >,
  ): Promise<MessageWithParticipants[]> {
    const oAuth2Client =
      await this.oAuth2ClientManagerService.getGoogleOAuth2Client(
        connectedAccount,
      );

    const batchedFetchImplementation = batchFetchImplementation({
      maxBatchSize: GMAIL_BATCH_REQUEST_MAX_SIZE,
    });

    const batchedGmailClient = google.gmail({
      version: 'v1',
      auth: oAuth2Client,
      fetchImplementation: batchedFetchImplementation,
    });

    const messagePromises = messageIds.map((messageId) =>
      batchedGmailClient.users.messages
        .get({
          userId: 'me',
          id: messageId,
        })
        .then((response) => ({ messageId, data: response.data, error: null }))
        .catch((error) => ({ messageId, data: null, error })),
    );

    const results = await Promise.all(messagePromises);

    const messages = results
      .map(({ messageId, data, error }) => {
        if (error) {
          this.gmailMessagesImportErrorHandler.handleError(error, messageId);

          return undefined;
        }

        return parseAndFormatGmailMessage(
          data as gmailV1.Schema$Message,
          connectedAccount,
        );
      })
      .filter(isDefined);

    if (
      messageChannel.messageFolderImportPolicy ===
      MessageFolderImportPolicy.ALL_FOLDERS
    ) {
      return messages;
    }

    const syncedFolderExternalIds = (messageChannel.messageFolders ?? [])
      .filter((folder) => folder.isSynced && folder.externalId)
      .map((folder) => folder.externalId as string);

    if (syncedFolderExternalIds.length === 0) {
      return messages;
    }

    const trackedThreadExternalIds =
      await this.resolveTrackedThreadExternalIds(
        messages,
        syncedFolderExternalIds,
        batchedGmailClient,
      );

    return filterGmailMessagesByFolderPolicy(
      messages,
      syncedFolderExternalIds,
      trackedThreadExternalIds,
    );
  }

  // For replies without synced folder labels, batch-fetch their thread-starter
  // from Gmail to check if the thread has the synced label.
  private async resolveTrackedThreadExternalIds(
    messages: MessageWithParticipants[],
    syncedFolderExternalIds: string[],
    gmailClient: gmailV1.Gmail,
  ): Promise<Set<string> | undefined> {
    const syncedFolderSet = new Set(syncedFolderExternalIds);

    const hasAnySyncedLabel = (labelIds: string[]) =>
      labelIds.some((labelId) => syncedFolderSet.has(labelId));

    // Only replies whose own labels don't match any synced folder need resolution
    const threadStarterIdsToFetch = [
      ...new Set(
        messages
          .filter(
            (message) =>
              message.externalId !== message.messageThreadExternalId &&
              !hasAnySyncedLabel(message.labelIds ?? []),
          )
          .map((message) => message.messageThreadExternalId),
      ),
    ];

    if (threadStarterIdsToFetch.length === 0) {
      return undefined;
    }

    // The batched gmail client coalesces concurrent .get() calls into multipart
    // requests, so we just fire them all and let the batcher handle efficiency.
    const results = await Promise.all(
      threadStarterIdsToFetch.map((threadStarterId) =>
        gmailClient.users.messages
          .get({ userId: 'me', id: threadStarterId, format: 'minimal' })
          .then((response) => ({
            threadStarterId,
            labelIds: response.data.labelIds,
          }))
          .catch(() => ({ threadStarterId, labelIds: null })),
      ),
    );

    const trackedThreadExternalIds = new Set(
      results
        .filter(({ labelIds }) => labelIds && hasAnySyncedLabel(labelIds))
        .map(({ threadStarterId }) => threadStarterId),
    );

    return trackedThreadExternalIds.size > 0
      ? trackedThreadExternalIds
      : undefined;
  }
}
