export interface OssEntry {
  id: string
  repo: string
  repoUrl: string
  title: string
  ref?: string
  date: string
  status: 'merged' | 'open' | 'released'
  description: string
}

export const ossEntries: OssEntry[] = [
  {
    id: 'hyprland-appsearch',
    repo: 'end-4/dots-hyprland',
    repoUrl: 'https://github.com/end-4/dots-hyprland',
    title: 'Fix AppSearch.qml deduplication algorithm',
    ref: 'AppSearch.qml',
    date: '2025',
    status: 'merged',
    description:
      'Patched the in-app application search deduplication logic that was mis-rendering entries on Arch-based systems after Flatpak discovery.',
  },
  {
    id: 'hyprland-flatpak',
    repo: 'end-4/dots-hyprland',
    repoUrl: 'https://github.com/end-4/dots-hyprland',
    title: 'Fix Flatpak discovery via XDG_DATA_DIRS',
    ref: 'xdg-data-dirs.patch',
    date: '2025',
    status: 'merged',
    description:
      'Resolved the path-resolution issue that prevented Flatpak-installed apps from showing up in the launcher on systems with non-standard XDG_DATA_DIRS.',
  },
  {
    id: 'prayer-times-lk',
    repo: 'Thanish-Ahmed/prayer-times-lk',
    repoUrl: 'https://github.com/Thanish-Ahmed/prayer-times-lk',
    title: 'Maintainer · Production Android app',
    ref: '14+ releases',
    date: '2025 – ongoing',
    status: 'released',
    description:
      'Modernized the legacy Views UI to Material Design 3 + Jetpack Compose, built the WorkManager scheduling layer, and shipped 4 home-screen widgets via Jetpack Glance.',
  },
]
