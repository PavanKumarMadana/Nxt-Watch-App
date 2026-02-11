import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const SavedVideosContainer = styled.div`
  display: flex;
  background-color: ${props => (props.isDarkTheme ? '#0f0f0f' : '#f9f9f9')};
  min-height: 100vh;
  margin-top: 60px;
`

export const SavedVideoContent = styled.div`
  flex-grow: 1;
  overflow-y: auto;
`

export const SavedTitleIconContainer = styled.div`
  display: flex;
  align-items: center;
  padding: 20px 40px;
  background-color: ${props => (props.isDarkTheme ? '#181818' : '#ebebeb')};
`

export const SavedTitle = styled.h1`
  font-family: 'Roboto';
  font-size: 25px;
  color: ${props => (props.isDarkTheme ? '#f9f9f9' : '#1e293b')};
  margin-left: 15px;
`

export const SavedVideoList = styled.ul`
  padding: 0;
  margin: 0;
  list-style-type: none;
  display: flex;
  flex-direction: column;
`

export const SavedVideoItem = styled.li`
  margin: 20px 40px;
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

export const SavedThumbnail = styled.img`
  width: 100%;
  max-width: 350px;
  @media screen and (max-width: 576px) {
    max-width: 100%;
  }
`

export const SavedVideoDetailsSection = styled.div`
  display: flex;
  padding: 10px 20px;
`

export const SavedContentSection = styled.div`
  display: flex;
  flex-direction: column;
`

export const SavedVideoTitle = styled.p`
  font-family: 'Roboto';
  font-size: 18px;
  color: ${props => (props.isDarkTheme ? '#f9f9f9' : '#1e293b')};
  margin: 0;
`

export const SavedVideoDetails = styled.p`
  font-family: 'Roboto';
  font-size: 14px;
  color: #64748b;
  margin: 5px 0;
`

export const NoSavedVideosView = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  height: 90vh;
`

export const NoSavedVideosImage = styled.img`
  width: 300px;
`

export const NoSavedVideosHeading = styled.h1`
  font-family: 'Roboto';
  font-size: 24px;
  color: ${props => (props.isDarkTheme ? '#f9f9f9' : '#1e293b')};
  margin-top: 30px;
`

export const NoSavedVideosDescription = styled.p`
  font-family: 'Roboto';
  font-size: 18px;
  color: #475569;
`
