import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const NavHeader = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 30px;
  background-color: ${props => (props.isDarkTheme ? '#212121' : '#ffffff')};
  height: 60px;
  width: 100%;
`

export const LogoLink = styled(Link)`
  text-decoration: none;
`

export const HeaderLogo = styled.img`
  width: 120px;
`

export const ActionsContainer = styled.div`
  display: flex;
  align-items: center;
`

export const ThemeButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  outline: none;
`

export const ProfileImage = styled.img`
  width: 30px;
  height: 30px;
  margin: 0 20px;
`

export const LogoutButton = styled.button`
  background: transparent;
  border: 1px solid ${props => (props.isDarkTheme ? '#ffffff' : '#3b82f6')};
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#3b82f6')};
  padding: 5px 15px;
  border-radius: 2px;
  font-family: 'Roboto';
  font-weight: bold;
  cursor: pointer;
`

export const IconButton = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
  outline: none;
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#000000')};
`

export const ModalContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: ${props => (props.isDarkTheme ? '#212121' : '#ffffff')};
  border-radius: 8px;
  padding: 30px;
  height: 200px;
  width: 400px;
`

export const ModalContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const PopupMessage = styled.p`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#00306e')};
  font-family: 'Roboto';
  font-size: 18px;
  margin-bottom: 30px;
  text-align: center;
`

export const ButtonsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  max-width: 250px;
`

export const CloseButton = styled.button`
  background: transparent;
  border: 1px solid #94a3b8;
  color: #94a3b8;
  padding: 10px 20px;
  border-radius: 2px;
  font-weight: bold;
  cursor: pointer;
`

export const ConfirmButton = styled.button`
  background-color: #3b82f6;
  color: #ffffff;
  border: none;
  padding: 10px 20px;
  border-radius: 2px;
  font-weight: bold;
  cursor: pointer;
`
