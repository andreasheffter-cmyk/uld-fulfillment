import type { ImgHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type AiImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  fill?: boolean;
  wrapperClassName?: string;
};

function webpSrc(src: string) {
  return src.replace(/\.(jpe?g|png)(\?[^#]*)?$/i, ".webp$2");
}

export function AiImage({
  fill = false,
  className,
  wrapperClassName,
  alt,
  src,
  loading,
  decoding,
  fetchPriority,
  ...props
}: AiImageProps) {
  const source = typeof src === "string" ? src : undefined;
  const webp = source ? webpSrc(source) : undefined;
  const eager = fetchPriority === "high" || loading === "eager";
  const img = (
    <img
      src={src}
      alt={alt ?? ""}
      loading={loading ?? (eager ? "eager" : "lazy")}
      decoding={decoding ?? "async"}
      fetchPriority={fetchPriority}
      className={cn(fill && "size-full object-cover", className)}
      {...props}
    />
  );

  return (
    <span
      className={cn(
        "relative block overflow-hidden",
        fill && "absolute inset-0",
        wrapperClassName,
      )}
    >
      {webp && webp !== source ? (
        <picture className={cn(fill && "block size-full")}>
          <source srcSet={webp} type="image/webp" />
          {img}
        </picture>
      ) : (
        img
      )}
    </span>
  );
}
