import styled from 'styled-components'

export const VideoDetailContainer = styled.div`
  background-color: ${props => (props.isDarkTheme ? '#0f0f0f' : '#f9f9f9')};
  min-height: 100vh;
  margin-top: 60px;
  width: 100%;
  padding: 20px;
`

export const VideoPlayerContainer = styled.div`
  width: 100%;
`

export const LoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 80vh;
`

export const VideoTitle = styled.p`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#000000')};
  font-family: 'Roboto';
  font-size: 20px;
  margin-top: 20px;
`

export const VideoStatsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  color: #64748b;
  font-family: 'Roboto';
`

export const ButtonsContainer = styled.div`
  display: flex;
`

export const CustomButton = styled.button`
  background: none;
  border: none;
  display: flex;
  align-items: center;
  color: ${props => props.color};
  cursor: pointer;
  margin-left: 15px;
  font-weight: bold;
`

export const Separator = styled.hr`
  border: 1px solid #cbd5e1;
  margin: 20px 0;
`

export const ChannelContainer = styled.div`
  display: flex;
  align-items: flex-start;
`

export const ProfileImage = styled.img`
  width: 50px;
  margin-right: 15px;
`

export const ChannelInfo = styled.div`
  display: flex;
  flex-direction: column;
`

export const ChannelName = styled.p`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#000000')};
  font-weight: bold;
  margin: 0;
`

export const Subscribers = styled.p`
  color: #64748b;
  font-size: 14px;
`

export const Description = styled.p`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#475569')};
  margin-top: 20px;
`
