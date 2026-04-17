/**
 * EBMECAPI v1 — TypeScript 型別
 *
 * 這份檔案目前手動維護核心 schemas。
 * 建議：正式開發時用 openapi-typescript 從 api.json 自動生成完整型別：
 *   npx openapi-typescript ../api.json -o src/types/api.generated.ts
 */

// ========= Auth =========
export interface LoginRequest {
  UserID: string | null
  Password: string | null
}

// ========= Product =========
export interface ProductInfo {
  ID: string | null
  Name: string | null
  Description?: string | null
  // ...（完整欄位建議從 api.json 產）
}

// ========= Module =========
export interface ModuleInfo {
  ParentProductID: string | null
  ID: string | null
  Name: string | null
  Description: string | null
  Detial_Description: string | null
  Detial_Description2: string | null
  IsOnlyOne: boolean
  IsNecessary: boolean
  ModulePriceTypeInfos: ModulePriceTypeInfo[] | null
  AgainstOrders: string | null
  AllowOrderLogicRule: string | null
}

export interface ModulePriceTypeInfo {
  PriceTypeID: number
  PriceTypeDesc: string | null
  PriceFormular: string | null
}

// ========= Buy / Cart =========
export interface BuyProductInfo {
  ProductSetEditMode: ProductSetEditMode
  Serial: string | null
  ID: string | null
  Name: string | null
  ProductID: string | null
  UseDayLicense: boolean
  DayLicenseCount: number
  IsUpgrade: boolean
  ActionTypeDescription: string | null
  SourceProductSetKey: string | null
  OldTotal: number
  NewTotal: number
  LicenseExpiredDate: string | null
  RemainDayLicenseCount: number
  OldUnitPriceForDayLicense: number
  OldTotalForDayLicense: number
  TotalForDayLicense: number
  TotalForBuyoutLicense: number
  UpgradeCostForDayLicense: number
  UnitPriceForDayLicense: number
  ModuleInfos: BuyProductModuleInfo[] | null
}

export interface BuyProductModuleInfo {
  ParentProductID: string | null
  ID: string | null
  Name: string | null
  Description: string | null
  Detial_Description: string | null
  IsOnlyOne: boolean
  IsNecessary: boolean
  Currency: string | null
  AgainstOrderIDJoinValues: string | null
  AgainstOrderIDs: string[] | null
  IsUpgrade: boolean
  AllowOrderLogicRule: string | null
  Selected: boolean
  OrderAmount: number
  AlreadyOrderAmount: number
  Price: number
  Subtotal: number
  AllowOrder: boolean
}

export enum ProductSetEditMode {
  New = 0,
  Edit = 1,
  Upgrade = 2,
}

// ========= Shopping Cart =========
export interface EditCartRequest {
  CartKey: string // uuid
}

// ========= Order =========
export interface ChangeOrderStatusRequest {
  Id: number
  StatusId: number
}

// ========= Generic =========
export interface IdRequest {
  Id: number
}

export interface GuidKeyRequest {
  Key: string // uuid
}

export interface EmptyRequest {
  // no fields; some endpoints require an empty body
  [key: string]: never
}
