import { useContext } from "react"
import { ThemeContext } from "../App"

function ThemeProvider() {
    const {mode, setMode} = useContext(ThemeContext)

    function change() {
        if (mode == 'light') {
            setMode(!mode)
            document.body.style = 'background: black;'
            document.body.style = 'color: white;';
        } else if (mode == 'dark') {
            setMode(!mode)
            document.body.style = 'background: white;'
            document.body.style = 'color: white;';
        }
    }

    return (
        <>
         <button onClick={change}>change theme</button>
        </>
    )
}

export default ThemeProvider