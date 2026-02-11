import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const SidebarContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 250px;
  height: 90vh;
  position: sticky;
  top: 60px;
  background-color: ${props => (props.isDarkTheme ? '#212121' : '#ffffff')};
`

export const NavItemsContainer = styled.ul`
  padding: 0;
  list-style-type: none;
`

export const NavLink = styled(Link)`
  text-decoration: none;
`

export const NavItem = styled.li`
  display: flex;
  align-items: center;
  padding: 10px 20px;
  color: ${props => (props.isDarkTheme ? '#f9f9f9' : '#313131')};
  &:hover {
    background-color: ${props => (props.isDarkTheme ? '#383838' : '#f1f5f9')};
  }
`

export const NavText = styled.p`
  font-family: 'Roboto';
  margin-left: 20px;
  font-size: 16px;
`

export const ContactInfo = styled.div`
  padding: 20px;
`

export const ContactHeading = styled.p`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#1e293b')};
  font-weight: bold;
  font-family: 'Roboto';
`

export const SocialIconsContainer = styled.div`
  display: flex;
  align-items: center;
  margin: 15px 0;
`

export const SocialIcon = styled.img`
  width: 30px;
  margin-right: 15px;
`

export const ContactNote = styled.p`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#1e293b')};
  font-family: 'Roboto';
  font-weight: 500;
`
