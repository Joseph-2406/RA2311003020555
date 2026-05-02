export const loggerMiddleware = async (apiCall: () => Promise<any>) => {
  console.log("📡 Request started...");
  const start = performance.now();

  const res = await apiCall();

  const end = performance.now();
  console.log(`✅ Response in ${Math.round(end - start)} ms`);

  return res;
};