import "./styles.css";
import React, { useState } from "react";
export default function App() {
const [isMember, setIsmember] = useState(false);
return (
<div className="App">
<label>est membre?</label>
<input
type="checkbox"
onChange={() => setIsmember(!isMember)}
checked={isMember}
/>
<p>votre remise est {isMember?0.2:0.1}</p>
</div>
);
}