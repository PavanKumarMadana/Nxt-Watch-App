import {withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import Popup from 'reactjs-popup'
import {BsMoon, BsBrightnessHigh} from 'react-icons/bs'

import NxtWatchContext from '../../context/NxtWatchContext'
import {
  NavHeader,
  LogoLink,
  HeaderLogo,
  ActionsContainer,
  ThemeButton,
  ProfileImage,
  LogoutButton,
  ModalContainer,
  ModalContent,
  ButtonsContainer,
  CloseButton,
  ConfirmButton,
  PopupMessage,
} from './styledComponents'

const Header = props => {
  const {history} = props
  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <NxtWatchContext.Consumer>
      {value => {
        const {isDarkTheme, toggleTheme} = value
        const logoUrl = isDarkTheme
          ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
          : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

        return (
          <NavHeader isDarkTheme={isDarkTheme}>
            <LogoLink to="/">
              <HeaderLogo src={logoUrl} alt="website logo" />
            </LogoLink>
            <ActionsContainer>
              <ThemeButton
                type="button"
                data-testid="theme"
                onClick={() => toggleTheme()}
              >
                {isDarkTheme ? (
                  <BsBrightnessHigh color="#ffffff" size={25} />
                ) : (
                  <BsMoon size={25} />
                )}
              </ThemeButton>
              <ProfileImage
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                alt="profile"
              />
              <Popup
                modal
                trigger={
                  <LogoutButton type="button" isDarkTheme={isDarkTheme}>
                    Logout
                  </LogoutButton>
                }
              >
                {close => (
                  <ModalContainer isDarkTheme={isDarkTheme}>
                    <ModalContent>
                      <PopupMessage isDarkTheme={isDarkTheme}>
                        Are you sure, you want to logout?
                      </PopupMessage>
                      <ButtonsContainer>
                        <CloseButton type="button" onClick={() => close()}>
                          Cancel
                        </CloseButton>
                        <ConfirmButton type="button" onClick={onClickLogout}>
                          Confirm
                        </ConfirmButton>
                      </ButtonsContainer>
                    </ModalContent>
                  </ModalContainer>
                )}
              </Popup>
            </ActionsContainer>
          </NavHeader>
        )
      }}
    </NxtWatchContext.Consumer>
  )
}

export default withRouter(Header)
