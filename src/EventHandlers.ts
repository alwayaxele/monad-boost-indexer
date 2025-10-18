/*
 * Please refer to https://docs.envio.dev for a thorough guide on all Envio indexer features
 */
import {
  AppHub,
  AppHub_AccountDeployed,
  AppHub_FaucetClaimed,
  AppHub_FaucetTokenAdded,
  AppHub_TransferExecuted,
} from "generated";

AppHub.AccountDeployed.handler(async ({ event, context }) => {
  const entity: AppHub_AccountDeployed = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    user: event.params.user,
    smartAccount: event.params.smartAccount,
    timestamp: event.params.timestamp,
  };

  context.AppHub_AccountDeployed.set(entity);
});

AppHub.FaucetClaimed.handler(async ({ event, context }) => {
  const entity: AppHub_FaucetClaimed = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    user: event.params.user,
    token: event.params.token,
    amount: event.params.amount,
    timestamp: event.params.timestamp,
  };

  context.AppHub_FaucetClaimed.set(entity);
});

AppHub.FaucetTokenAdded.handler(async ({ event, context }) => {
  const entity: AppHub_FaucetTokenAdded = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    token: event.params.token,
    amount: event.params.amount,
  };

  context.AppHub_FaucetTokenAdded.set(entity);
});

AppHub.TransferExecuted.handler(async ({ event, context }) => {
  const entity: AppHub_TransferExecuted = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    user: event.params.user,
    token: event.params.token,
    to: event.params.to,
    amount: event.params.amount,
    timestamp: event.params.timestamp,
  };

  context.AppHub_TransferExecuted.set(entity);
});
