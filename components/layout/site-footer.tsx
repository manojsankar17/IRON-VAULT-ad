import { IronVaultLogo } from "@/components/brand/ironvault-logo";
import { Container } from "@/components/ui/container";
import { DemoNotice } from "@/components/ui/demo-notice";
import { siteConfig } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <Container className="flex flex-col gap-8 py-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <IronVaultLogo showTagline />
        </div>
        <div className="max-w-2xl lg:text-right">
          <DemoNotice
            compact
            className="border-l-0 pl-0 lg:border-l-2 lg:pl-4"
          />
          <p className="type-small mt-3 text-muted">
            {siteConfig.demo.footer}
          </p>
        </div>
      </Container>
    </footer>
  );
}
