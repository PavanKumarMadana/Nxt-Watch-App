import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const TrendingContainer = styled.div`
  display: flex;
  background-color: ${props => (props.isDarkTheme ? '#0f0f0f' : '#f9f9f9')};
  min-height: 100vh;
  margin-top: 60px;
`

export const TrendingContent = styled.div`
  flex-grow: 1;
  overflow-y: auto;
`

export const TrendingTitleIconContainer = styled.div`
  display: flex;
  align-items: center;
  padding: 20px;
  background-color: ${props => (props.isDarkTheme ? '#181818' : '#ebebeb')};
`

export const TrendingTitle = styled.h1`
  font-family: 'Roboto';
  font-size: 25px;
  color: ${props => (props.isDarkTheme ? '#f9f9f9' : '#1e293b')};
  margin-left: 15px;
`
export const TrendingVideoList = styled.ul`
  padding: 0;
  list-style-type: none;
  display: flex;
  flex-direction: column;
`

export const TrendingVideoItem = styled.li`
  margin-bottom: 20px;
  width: 100%;
`

export const NavLink = styled(Link)`
  text-decoration: none;
  display: flex;
  flex-direction: row;
  @media screen and (max-width: 576px) {
    flex-direction: column;
  }
`

export const TrendingThumbnail = styled.img`
  width: 100%;
  max-width: 350px;
  @media screen and (max-width: 576px) {
    max-width: 100%;
  }
`

export const VideoDetailsSection = styled.div`
  display: flex;
  padding: 10px;
`

export const TrendingProfileImage = styled.img`
  width: 35px;
  height: 35px;
  border-radius: 50px;
  margin-right: 15px;
  @media screen and (min-width: 576px) {
    display: none;
  }
`

export const TrendingContentSection = styled.div`
  display: flex;
  flex-direction: column;
`

export const TrendingVideoTitle = styled.p`
  font-family: 'Roboto';
  font-size: 18px;
  color: ${props => (props.isDarkTheme ? '#f9f9f9' : '#1e293b')};
  margin: 0;
`

export const TrendingVideoDetails = styled.p`
  font-family: 'Roboto';
  font-size: 14px;
  color: #64748b;
  margin: 5px 0;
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
  padding: 20px;
`

export const FailureImage = styled.img`width: 250px;`
export const FailureHeading = styled.h1`color: ${props =>
  props.isDarkTheme ? '#ffffff' : '#000000'};`
export const FailureDescription = styled.p`color: #64748b;`
export const RetryButton = styled.button`background-color: #4f46e5; color: #ffffff; border: none; padding: 10px 20px; cursor: pointer;`
