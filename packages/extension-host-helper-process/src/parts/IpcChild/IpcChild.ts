import * as IpcChildModule from '../IpcChildModule/IpcChildModule.ts'

interface LegacyIpcTransport {
  readonly on: (
    type: 'message',
    listener: (event: { readonly data: unknown; readonly target: unknown }) => Promise<void>,
  ) => void
}

export type IpcTransport = EventTarget | LegacyIpcTransport

interface ListenOptions {
  readonly handle?: unknown
  readonly messagePort?: unknown
  readonly method: number
  readonly request?: unknown
}

interface TransportModule {
  readonly listen: (params: Omit<ListenOptions, 'method'>) => unknown
  readonly signal?: (ipc: unknown) => void
  readonly wrap: (ipc: unknown) => IpcTransport
}

export const listen = async ({ method, ...params }: ListenOptions): Promise<IpcTransport> => {
  // The installed IPC package omits the signal hook and legacy WebSocket listener from its declarations.
  const module = IpcChildModule.getModule(method) as unknown as TransportModule
  const rawIpc = await module.listen(params)
  if (module.signal) {
    module.signal(rawIpc)
  }
  const ipc = module.wrap(rawIpc)
  return ipc
}
