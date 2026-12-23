class SearchState {
  query = $state('');
  resultCount = $state<number | null>(null);
  private lastReportedMissing = '';

  reportMissingIfEmpty() {
    if (typeof window === 'undefined') return;
    const q = this.query.trim();
    if (!q || this.resultCount !== 0) return;
    const normalized = q.toLowerCase();
    if (normalized === this.lastReportedMissing) return;
    this.lastReportedMissing = normalized;
    window.goatcounter?.count({
      path: `missing/${encodeURIComponent(normalized)}`,
      title: q,
      event: true
    });
  }
}

export const searchState = new SearchState();
