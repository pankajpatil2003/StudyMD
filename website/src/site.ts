export const repo = 'https://github.com/pankajpatil2003/StudyMD';
const version = '0.1.0-beta.1';
export const android = {
  version,
  size: '114 MiB',
  minimum: 'Android 7.0 or later',
  apk: `${repo}/releases/download/v${version}/StudyMD-${version}.apk`,
  notes: `${repo}/releases/tag/v${version}`,
  terms: repo + '/blob/master/BETA-TERMS.md',
};
export const base = import.meta.env.BASE_URL;
export const pages = {
  '': 'Home',
  'guide/': 'Guide',
  'examples/': 'Examples',
  'releases/': 'Releases',
  'privacy/': 'Privacy',
  'support/': 'Support',
};
