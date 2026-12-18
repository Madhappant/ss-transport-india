import NextImage, { type ImageProps } from "next/image";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function assetPath(src: string): string {
  if (!src.startsWith("/")) return src;
  if (BASE_PATH && src.startsWith(`${BASE_PATH}/`)) return src;
  return `${BASE_PATH}${src}`;
}

export function SiteImage({ src, alt, ...rest }: ImageProps) {
  const resolvedSrc = typeof src === "string" ? assetPath(src) : src;
  return <NextImage src={resolvedSrc} alt={alt} {...rest} />;
}
