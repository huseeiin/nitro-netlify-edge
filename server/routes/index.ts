import { defineCachedHandler } from "nitro/cache";

export default defineCachedHandler((e) => {
  return "hi";
});
