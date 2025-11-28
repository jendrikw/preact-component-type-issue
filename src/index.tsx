import { render } from 'preact';
import Plot from 'react-plotly.js';

export function App() {
	return (
		<Plot data={[]} layout={{}}></Plot>
	);
}

render(<App />, document.getElementById('app')!);
