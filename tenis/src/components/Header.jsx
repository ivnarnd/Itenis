import icon from '../assets/icon.svg';
const Header = () => {
    return (
        <header className='header'>
            <img src={icon} alt="logo de itenis" className='header-logo'/>
            <h1 className='header-h1'>Itenis</h1>
        </header>
    )
}
export default Header