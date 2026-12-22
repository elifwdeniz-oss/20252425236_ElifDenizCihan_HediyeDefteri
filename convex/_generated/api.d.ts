/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as ayarlar from "../ayarlar.js";
import type * as hediyeler from "../hediyeler.js";
import type * as kisiler from "../kisiler.js";
import type * as ornekVeri from "../ornekVeri.js";
import type * as ozelGunler from "../ozelGunler.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  ayarlar: typeof ayarlar;
  hediyeler: typeof hediyeler;
  kisiler: typeof kisiler;
  ornekVeri: typeof ornekVeri;
  ozelGunler: typeof ozelGunler;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
