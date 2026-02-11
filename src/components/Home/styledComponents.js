import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const HomeContainer = styled.div`
  display: flex;
  background-color: ${props => (props.isDarkTheme ? '#181818' : '#f9f9f9')};
  min-height: 100vh;
  margin-top: 60px;
`

export const HomeContent = styled.div`
  flex-grow: 1;
  padding: 20px;
  overflow-y: auto;
`

export const BannerContainer = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  background-size: cover;
  height: 200px;
  display: flex;
  justify-content: space-between;
  padding: 20px;
`

export const BannerLeftPart = styled.div`
  width: 80%;
`

export const BannerRightPart = styled.div`
  width: 20%;
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
`

export const BannerImage = styled.img`
  width: 120px;
`

export const BannerText = styled.p`
  font-family: 'Roboto';
  font-size: 18px;
  color: #1e293b;
`

export const BannerButton = styled.button`
  background: transparent;
  border: 1px solid #1e293b;
  padding: 10px 20px;
  font-weight: bold;
  cursor: pointer;
`

export const BannerCloseButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
`

export const SearchContainer = styled.div`
  display: flex;
  border: 1px solid #606060;
  width: 100%;
  max-width: 450px;
  height: 35px;
  margin: 20px 0;
`

export const SearchInput = styled.input`
  flex-grow: 1;
  border: none;
  background-color: transparent;
  color: ${props => (props.isDarkTheme ? '#f9f9f9' : '#1e293b')};
  padding: 0 15px;
  outline: none;
`

export const SearchIconContainer = styled.button`
  width: 70px;
  background-color: ${props => (props.isDarkTheme ? '#313131' : '#ebebeb')};
  border: none;
  border-left: 1px solid #606060;
  cursor: pointer;
  color: #606060;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const LoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 50vh;
`

export const FailureView = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 20px;
`

export const FailureImage = styled.img`
  width: 250px;
`

export const FailureHeading = styled.h1`
  font-family: 'Roboto';
  font-size: 24px;
  color: ${props => (props.isDarkTheme ? '#f9f9f9' : '#1e293b')};
`

export const FailureDescription = styled.p`
  font-family: 'Roboto';
  color: #64748b;
`

export const RetryButton = styled.button`
  background-color: #4f46e5;
  color: #ffffff;
  border: none;
  padding: 10px 25px;
  border-radius: 5px;
  cursor: pointer;
  font-weight: bold;
`

export const VideosList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  padding: 0;
  list-style-type: none;
`

export const VideoItem = styled.li`
  width: 100%;
  max-width: 300px;
  margin: 10px;
  @media screen and (max-width: 576px) {
    max-width: 100%;
  }
`

export const NavLink = styled(Link)`
  text-decoration: none;
`

export const ThumbnailImage = styled.img`
  width: 100%;
`

export const VideoDetailsContainer = styled.div`
  display: flex;
  margin-top: 10px;
`

export const ProfileImage = styled.img`
  width: 35px;
  height: 35px;
  border-radius: 50px;
  margin-right: 12px;
`

export const ContentSection = styled.div`
  display: flex;
  flex-direction: column;
`

export const Title = styled.p`
  font-family: 'Roboto';
  font-size: 14px;
  color: ${props => (props.isDarkTheme ? '#f9f9f9' : '#1e293b')};
  margin: 0;
  line-height: 1.5;
`

export const ChannelName = styled.p`
  font-family: 'Roboto';
  font-size: 13px;
  color: #64748b;
  margin: 8px 0;
`

export const ViewsAndDate = styled.p`
  font-family: 'Roboto';
  font-size: 13px;
  color: #64748b;
  margin: 0;
`

export const NoVideosView = styled(FailureView)``
export const NoVideosImage = styled.img`width: 250px;`
export const NoVideosHeading = styled.h1`
  font-family: 'Roboto';
  color: ${props => (props.isDarkTheme ? '#f9f9f9' : '#1e293b')};
`
export const NoVideosDescription = styled.p`color: #64748b;`
