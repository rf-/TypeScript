//// [tests/cases/compiler/conflictMarkerJujutsuTriviaJsx1.tsx] ////

//// [conflictMarkerJujutsuTriviaJsx1.tsx]
declare namespace JSX {
    interface Element {
        __jsxElement: true;
    }
    interface IntrinsicElements {
        div: { children?: string };
    }
}

const x =
<<<<<<< conflict 1 of 1
+++++++ selected 1234 "selected"
<div>left
------- base 5678 "base"
<div>base
+++++++ other 9abc "theirs"
<div>theirs
>>>>>>> conflict 1 of 1 ends
</div>;


//// [conflictMarkerJujutsuTriviaJsx1.jsx]
"use strict";
const x = <div>left
</div>;
