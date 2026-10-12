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

const selectedElement = <div>
<<<<<<< conflict 1 of 1
%%%%%%% diff from: puqzxvrm 9be6077e "call c()"
\\\\\\\        to: lnqukurm 3504bbcc "call a()"
-     c();
+     a();
+++++++ selected 1234 "selected"
selected
</div>;
const selectedValue = 1;
------- base 5678 "base"
const discarded = <div>base</div>;
+++++++ other 9abc "theirs"
const discarded = <div>theirs</div>;
>>>>>>> conflict 1 of 1 ends
const shared = 2;
