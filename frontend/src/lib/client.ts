import createClient from "openapi-fetch";
import type { paths } from "@/types/api";

// paths 型を渡すことで、URL・パラメータ・レスポンスに型が付く
export const client = createClient<paths>({
  baseUrl: "http://localhost:8000",
});
