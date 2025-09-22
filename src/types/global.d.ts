// 全局类型声明文件

// 声明 plus 全局变量
interface WgtInfo {
  appid: string
  version: string
  name: string
  description: string
  author: string
  email: string
  features: unknown
  versionCode?: number
}

interface PlusRuntime {
  appid: string
  version: string
  versionCode?: number
  getProperty: (appid: string, callback: (wgtinfo: WgtInfo) => void) => void
}

interface PlusNativeUI {
  confirm: (
    message: string,
    callback: (event: { index: number }) => void,
    title: string,
    buttons: string[],
  ) => void
  toast: (message: string) => void
}

interface Plus {
  runtime: PlusRuntime
  nativeUI: PlusNativeUI
}

declare const plus: Plus

// 声明 @ombro/h5plus 模块类型
declare module '@ombro/h5plus' {
  export function execPlus<T = unknown>(callback: (plus: Plus) => T | Promise<T>): Promise<T>

  export interface CheckVersionOptions {
    manifestUrl: string
    silent?: boolean
  }

  export interface CheckVersionResult {
    hasNewVersion: boolean
    appid: string
    version: string
    versionCode: number
    manifestUrl: string
    manifest: Record<string, unknown>
  }

  export interface UpgradeOptions extends CheckVersionOptions {
    wgtUrl?: string | ((result: CheckVersionResult) => string)
    behavior?: 'restart' | 'none'
  }

  export interface Platform {
    iPhone: boolean
    iPad: boolean
    Android: boolean
  }

  export function checkVersion(options: CheckVersionOptions): Promise<CheckVersionResult>
  export function upgrade(options: UpgradeOptions): Promise<void>
  export const platform: Platform
}

// 扩展Window接口
declare global {
  interface Window {
    plus?: Plus
  }
}
