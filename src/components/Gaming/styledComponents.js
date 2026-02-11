import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const GamingContainer = styled.div`
  background-color: ${props => (props.isDarkTheme ? '#0f0f0f' : '#f9f9f9')};
  min-height: 100vh;
  margin-top: 60px;
  width: 100%;
  overflow-y: auto;
`

export const GamingTitleIconContainer = styled.div`
  display: flex;
  align-items: center;
  padding: 20px;
  background-color: ${props => (props.isDarkTheme ? '#181818' : '#ebebeb')};
`

export const GamingTitle = styled.h1`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#000000')};
  font-family: 'Roboto';
  margin-left: 15px;
`

export const GamingVideoList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  padding: 20px;
  list-style-type: none;
`

export const GamingVideoItem = styled.li`
  width: 100%;
  max-width: 250px;
  margin-right: 20px;
  margin-bottom: 40px;
`

export const GamingThumbnail = styled.img`
  width: 100%;
`

export const GamingContentSection = styled.div`
  display: flex;
  flex-direction: column;
  padding-top: 10px;
`

export const GamingVideoTitle = styled.p`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#000000')};
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 5px;
`

export const GamingViewsCount = styled.p`
  color: #64748b;
  font-size: 14px;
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
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 40px;
`

export const RetryButton = styled.button`
  background-color: #4f46e5;
  color: #ffffff;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
`

export const NavLink = styled(Link)`
  text-decoration: none;
`
