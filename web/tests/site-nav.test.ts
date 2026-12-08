import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { Window } from 'happy-dom';
import { beforeAll, describe, expect, it } from 'vitest';
import LangSwitch from '../src/components/LangSwitch.astro';
import SiteNav from '../src/components/SiteNav.astro';
import { NAV, NAV_GROUPS, navItems } from '../src/lib/nav';

let container: AstroContainer;
beforeAll(async () => {
  container = await AstroContainer.create();
});

async function render(pathname: string): Promise<Document> {
  const html = await container.renderToString(SiteNav, { props: { pathname, base: '/datenbanken-1-kurs/' } });
  const doc = new Window().document;
  doc.body.innerHTML = html;
  return doc as unknown as Document;
}

function label(a: Element): string {
  return (a.textContent ?? '').replace(/^\s*\d+\s*/, '').trim();
}

describe('SiteNav', () => {
  it('is the labelled main navigation with a settled verify unit', async () => {
    const doc = await render('/datenbanken-1-kurs/');
    const nav = doc.querySelector('nav#site-nav')!;
    expect(nav).not.toBeNull();
    expect(nav.getAttribute('aria-label')).toBe('Hauptnavigation');
    expect(nav.getAttribute('data-verify-unit')).toBe('site-nav');
    expect(nav.getAttribute('data-verify-state')).toBe('ready');
    expect(nav.getAttribute('data-verify-count')).toBe('13');
  });

  it('renders one list per group, named by its visible label', async () => {
    const doc = await render('/datenbanken-1-kurs/');
    const lists = [...doc.querySelectorAll('#site-nav ul[aria-labelledby]')];
    expect(lists).toHaveLength(NAV_GROUPS.length);
    lists.forEach((ul, i) => {
      const group = NAV_GROUPS[i];
      const labelEl = doc.getElementById(ul.getAttribute('aria-labelledby')!);
      expect(labelEl?.textContent?.trim()).toBe(group.label);
      const wrapper = ul.closest('[data-verify-group]')!;
      expect(wrapper.getAttribute('data-verify-group')).toBe(group.id);
      expect(wrapper.getAttribute('data-verify-count')).toBe(String(group.items.length));
      expect([...ul.querySelectorAll('a')].map(label)).toEqual(group.items.map((item) => item.label));
    });
  });

  it('links every entry below the base path, in group order', async () => {
    const doc = await render('/datenbanken-1-kurs/');
    const links = [...doc.querySelectorAll('#site-nav a')];
    expect(links.map(label)).toEqual(NAV.map((n) => n.label));
    expect(links.map((a) => a.getAttribute('href'))).toEqual(NAV.map((n) => `/datenbanken-1-kurs/${n.path}`));
  });

  it.each([
    ['/datenbanken-1-kurs/', 'Dashboard'],
    ['/datenbanken-1-kurs/index.html', 'Dashboard'],
    ['/datenbanken-1-kurs/themen/t04/', 'Themen'],
    ['/datenbanken-1-kurs/klausur/e01/', 'Klausur'],
    ['/datenbanken-1-kurs/einstellungen/', 'Einstellungen'],
  ])('marks exactly one entry as current on %s', async (pathname, expected) => {
    const doc = await render(pathname);
    const current = [...doc.querySelectorAll('#site-nav [aria-current]')];
    expect(current).toHaveLength(1);
    expect(current[0].getAttribute('aria-current')).toBe('page');
    expect(label(current[0])).toBe(expected);
  });

  it('marks nothing on a page outside the navigation (404)', async () => {
    const doc = await render('/datenbanken-1-kurs/gibt-es-nicht/');
    expect(doc.querySelectorAll('#site-nav [aria-current]')).toHaveLength(0);
  });
});

describe('SiteNav in English (#6)', () => {
  async function renderEn(pathname: string): Promise<Document> {
    const html = await container.renderToString(SiteNav, { props: { pathname, base: '/datenbanken-1-kurs/', lang: 'en' } });
    const doc = new Window().document;
    doc.body.innerHTML = html;
    return doc as unknown as Document;
  }

  it('is labelled in English and links the English pages', async () => {
    const doc = await renderEn('/datenbanken-1-kurs/en/');
    expect(doc.querySelector('nav#site-nav')!.getAttribute('aria-label')).toBe('Main navigation');
    const links = [...doc.querySelectorAll('#site-nav a')];
    expect(links.map(label)).toEqual(navItems('en').map((n) => n.label));
    expect(links.map((a) => a.getAttribute('href'))).toEqual(navItems('en').map((n) => `/datenbanken-1-kurs/${n.path}`));
    expect(links.map((a) => a.getAttribute('href'))).toContain('/datenbanken-1-kurs/en/topics/');
  });

  it.each([
    ['/datenbanken-1-kurs/en/', 'Dashboard'],
    ['/datenbanken-1-kurs/en/topics/t04/', 'Topics'],
    ['/datenbanken-1-kurs/en/crib-sheet/', 'Crib sheet'],
  ])('marks exactly one entry as current on %s', async (pathname, expected) => {
    const doc = await renderEn(pathname);
    const current = [...doc.querySelectorAll('#site-nav [aria-current]')];
    expect(current).toHaveLength(1);
    expect(label(current[0])).toBe(expected);
  });
});

describe('LangSwitch (#6)', () => {
  async function renderSwitch(pathname: string): Promise<Element> {
    const html = await container.renderToString(LangSwitch, { props: { pathname, base: '/datenbanken-1-kurs/' } });
    const doc = new Window().document;
    doc.body.innerHTML = html;
    return doc.querySelector('[data-verify-unit="lang-switch"]') as unknown as Element;
  }

  it('links a German page to its English counterpart, named and marked in English', async () => {
    const unit = await renderSwitch('/datenbanken-1-kurs/themen/t04/');
    expect(unit.getAttribute('data-verify-state')).toBe('ready');
    expect(unit.getAttribute('data-verify-count')).toBe('1');
    const a = unit.querySelector('a')!;
    expect(a.getAttribute('href')).toBe('/datenbanken-1-kurs/en/topics/t04/');
    expect(a.getAttribute('hreflang')).toBe('en');
    expect(a.getAttribute('lang')).toBe('en');
    expect(a.textContent?.trim()).toBe('English');
    expect(a.getAttribute('aria-label')).toBe('This page in English');
  });

  it('links an English page back to the German one', async () => {
    const unit = await renderSwitch('/datenbanken-1-kurs/en/exams/e01/');
    const a = unit.querySelector('a')!;
    expect(a.getAttribute('href')).toBe('/datenbanken-1-kurs/klausur/e01/');
    expect(a.getAttribute('hreflang')).toBe('de');
    expect(a.getAttribute('lang')).toBe('de');
    expect(a.textContent?.trim()).toBe('Deutsch');
    expect(a.getAttribute('aria-label')).toBe('Diese Seite auf Deutsch');
  });
});
