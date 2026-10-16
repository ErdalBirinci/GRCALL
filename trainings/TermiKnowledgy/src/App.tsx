/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import TermiKnowledgy from './components/TermiKnowledgy';

export default function App() {
  return (
    <div className="h-screen w-full bg-halftone-white text-black selection:bg-yellow-300">
      <TermiKnowledgy />
    </div>
  );
}
