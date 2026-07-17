import { createAssetHref, SITE_CONFIG } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type PersonalPhotoProps = {
  className?: string;
  imageClassName?: string;
  loading?: "eager" | "lazy";
  sizes?: string;
};

export function PersonalPhoto({
  className,
  imageClassName,
  loading = "lazy",
  sizes,
}: PersonalPhotoProps) {
  return (
    <picture className={cn("block overflow-hidden rounded-lg", className)}>
      <source
        srcSet={createAssetHref(SITE_CONFIG.profileImageWebp)}
        type="image/webp"
        sizes={sizes}
      />
      <img
        src={createAssetHref(SITE_CONFIG.profileImage)}
        alt="Julián Díaz, ingeniero de software"
        width={1440}
        height={960}
        loading={loading}
        decoding="async"
        className={cn(
          "h-full w-full object-cover object-[58%_35%]",
          imageClassName,
        )}
        sizes={sizes}
      />
    </picture>
  );
}
