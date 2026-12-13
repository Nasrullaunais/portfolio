export interface OssEntry {
  id: string
  repo: string
  repoUrl: string
  prUrl?: string
  prLabel?: string
  title: string
  artifact: string
  period: string
  status: 'merged' | 'maintainer'
  description: string
}

export const ossEntries: OssEntry[] = [
  {
    id: 'wso2-ballerina-auth-ldap',
    repo: 'ballerina-platform/module-ballerina-auth',
    repoUrl: 'https://github.com/ballerina-platform/module-ballerina-auth',
    prUrl: 'https://github.com/ballerina-platform/module-ballerina-auth/pull/1629',
    prLabel: 'PR #1629',
    title: 'Escape special characters in LDAP search filters',
    artifact: 'GetGroups.java, LdapUtils.java',
    period: 'Nov 2026',
    status: 'merged',
    description:
      'Fixed a security bug in LDAP login where unescaped usernames let a user named "*" get every group\'s permissions and trailing backslashes crashed login. Added RFC 4515 filter escaping across user and group lookups, closed 3 issues, and added 9 OpenLDAP regression tests.',
  },
  {
    id: 'hyprland-appsearch',
    repo: 'end-4/dots-hyprland',
    repoUrl: 'https://github.com/end-4/dots-hyprland',
    title: 'Deduplicated launcher search results on Arch Linux',
    artifact: 'AppSearch.qml',
    period: '2025',
    status: 'merged',
    description:
      'Debugged and patched the QML application search logic so desktop entries no longer rendered twice on Arch-based installations.',
  },
  {
    id: 'hyprland-flatpak',
    repo: 'end-4/dots-hyprland',
    repoUrl: 'https://github.com/end-4/dots-hyprland',
    title: 'Fixed Flatpak discovery through XDG_DATA_DIRS',
    artifact: 'XDG_DATA_DIRS',
    period: '2025',
    status: 'merged',
    description:
      'Corrected application path resolution so Flatpak apps appear natively in the launcher across non-default data directory setups.',
  },
  {
    id: 'prayer-times-lk',
    repo: 'Thanish-Ahmed/prayer-times-lk',
    repoUrl: 'https://github.com/Thanish-Ahmed/prayer-times-lk',
    title: 'Production Android app modernization and maintenance',
    artifact: 'v5.4.0, 14+ releases',
    period: '2025 - Present',
    status: 'maintainer',
    description:
      'Migrated legacy Android Views to Material Design 3 and Jetpack Compose, rebuilt background scheduling on WorkManager, and shipped 4 Jetpack Glance home-screen widgets.',
  },
]
