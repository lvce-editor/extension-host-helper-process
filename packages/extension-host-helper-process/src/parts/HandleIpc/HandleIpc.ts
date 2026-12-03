import type { IpcTransport } from '../IpcChild/IpcChild.ts'
import * as HandleMessage from '../HandleMessage/HandleMessage.ts'

export const handleIpc = (ipc: IpcTransport): void => {
  if ('addEventListener' in ipc) {
    ipc.addEventListener('message', (event) => {
      void HandleMessage.handleMessage(event as MessageEvent<unknown>)
    })
  } else {
    // deprecated
    ipc.on('message', HandleMessage.handleMessage)
  }
}
