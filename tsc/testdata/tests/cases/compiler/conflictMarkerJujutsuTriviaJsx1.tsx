// @target: es2015
// @jsx: preserve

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
