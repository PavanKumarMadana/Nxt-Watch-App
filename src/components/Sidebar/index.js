import {AiFillHome, AiFillFire, AiFillFolderAdd} from 'react-icons/ai'
import {SiSteam} from 'react-icons/si'

import NxtWatchContext from '../../context/NxtWatchContext'
import {
  SidebarContainer,
  NavItemsContainer,
  NavLink,
  NavItem,
  NavText,
  ContactInfo,
  ContactHeading,
  SocialIconsContainer,
  SocialIcon,
  ContactNote,
} from './styledComponents'

const Sidebar = () => (
  <NxtWatchContext.Consumer>
    {value => {
      const {isDarkTheme} = value
      return (
        <SidebarContainer isDarkTheme={isDarkTheme}>
          <NavItemsContainer>
            <NavLink to="/">
              <NavItem isDarkTheme={isDarkTheme}>
                <AiFillHome size={20} />
                <NavText>Home</NavText>
              </NavItem>
            </NavLink>
            <NavLink to="/trending">
              <NavItem isDarkTheme={isDarkTheme}>
                <AiFillFire size={20} />
                <NavText>Trending</NavText>
              </NavItem>
            </NavLink>
            <NavLink to="/gaming">
              <NavItem isDarkTheme={isDarkTheme}>
                <SiSteam size={20} />
                <NavText>Gaming</NavText>
              </NavItem>
            </NavLink>
            <NavLink to="/saved-videos">
              <NavItem isDarkTheme={isDarkTheme}>
                <AiFillFolderAdd size={20} />
                <NavText>Saved videos</NavText>
              </NavItem>
            </NavLink>
          </NavItemsContainer>
          <ContactInfo>
            <ContactHeading isDarkTheme={isDarkTheme}>
              CONTACT US
            </ContactHeading>
            <SocialIconsContainer>
              <SocialIcon
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                alt="facebook logo"
              />
              <SocialIcon
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                alt="twitter logo"
              />
              <SocialIcon
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                alt="linked in logo"
              />
            </SocialIconsContainer>
            <ContactNote isDarkTheme={isDarkTheme}>
              Enjoy! Now to see your channels and recommendations!
            </ContactNote>
          </ContactInfo>
        </SidebarContainer>
      )
    }}
  </NxtWatchContext.Consumer>
)

export default Sidebar
