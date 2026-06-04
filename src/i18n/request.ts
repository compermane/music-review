import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async () => {
  const locale = 'pt';
  const messages = (
    (await import(`../../messages/${locale}.json`)) as {
      default: Record<string, unknown>;
    }
  ).default;

  return {
    locale,
    messages,
  };
});
