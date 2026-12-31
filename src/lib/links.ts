/** Home anchors when already on the home page; absolute home anchors everywhere else. */
export function sectionHref(id: string, pathname: string): string {
  const onHome = pathname === '/';
  const clean = id.replace(/^#/, '');
  return onHome ? `#${clean}` : `/#${clean}`;
}

export function isCurrentSection(id: string, pathname: string): boolean {
  return pathname === '/' && id === 'top';
}
