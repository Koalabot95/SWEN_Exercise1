// Discriminated Unions - jede Variante hat ein Type-Feld
type UIState =
  | { type: 'Loading' }
  | { type: 'Loaded'; data: string }
  | { type: 'Error'; message: string };

// Narrowing - Typescript verengt den Typ automatisch (zB nur Type - Loading oder Type Loaded mit einem Data-Feld)
function processUIState(state: UIState): string {
  switch (state.type) {
    case 'Loading': return 'Lädt...';
    case 'Loaded': return `Daten: ${state.data}`;
    case 'Error': return `Fehler: ${state.message}`;
    default:
      // Exhaustiveness-Check - TypeScript wirft Fehler, wenn ein neuer Typ hinzugefügt wird,
      // der nicht im switch behandelt wird. Code bleibt immer aktuell.
      const _exhaustiveCheck: never = state;
      return _exhaustiveCheck;
  }
}

// Beispielaufrufe
console.log(processUIState({ type: 'Loading' }));
console.log(processUIState({ type: 'Loaded', data: 'Touren' }));
console.log(processUIState({ type: 'Error', message: 'Netzwerkfehler' }));