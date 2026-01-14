import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { source } from '@/lib/source';
import { baseOptions } from '@/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/Waskitha'>) {
  return (
    <div className="bg-gradient-to-br from-[#f0f9fd] to-[#e6f4fc]">
      <DocsLayout
        tree={source.getPageTree()}
        {...baseOptions()}
      >
        {children}
      </DocsLayout>
    </div>
  );
}