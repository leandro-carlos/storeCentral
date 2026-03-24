type GetToken = () => string | null;
type UnauthorizedHandler = () => Promise<void> | void;

let getTokenImpl: GetToken = () => null;
let onUnauthorizedImpl: UnauthorizedHandler = () => undefined;

export function registerSessionBridge(config: {
  getToken: GetToken;
  onUnauthorized: UnauthorizedHandler;
}) {
  getTokenImpl = config.getToken;
  onUnauthorizedImpl = config.onUnauthorized;
}

export function getAccessToken() {
  return getTokenImpl();
}

export async function handleUnauthorized() {
  await onUnauthorizedImpl();
}
