import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface ImageLightboxProps {
  open: boolean;
  onClose: () => void;
  image: string;
  title: string;
  subtitle?: string;
}

export const ImageLightbox = ({
  open,
  onClose,
  image,
  title,
  subtitle,
}: ImageLightboxProps) => {
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent
        className="max-w-3xl p-4 sm:p-6 border theme-transition"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <DialogHeader className="text-left">
          <DialogTitle
            className="font-display text-lg font-semibold pr-6"
            style={{ color: "var(--text-primary)" }}
          >
            {title}
          </DialogTitle>
          {subtitle && (
            <DialogDescription
              className="text-sm"
              style={{ color: "var(--text-secondary)" }}
            >
              {subtitle}
            </DialogDescription>
          )}
        </DialogHeader>
        <div
          className="mt-2 overflow-hidden rounded-lg border flex items-center justify-center max-h-[72vh]"
          style={{
            backgroundColor: "var(--bg-page)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <img
            src={image}
            alt={title}
            className="max-h-[70vh] w-auto object-contain"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};
