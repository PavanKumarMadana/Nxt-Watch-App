import styled from 'styled-components'

export const NotFoundContainer = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: ${props => (props.isDarkTheme ? '#0f0f0f' : '#f9f9f9')};
  margin-top: 60px;
`

export const NotFoundContent = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding: 20px;
  text-align: center;
`

export const NotFoundImage = styled.img`
  width: 100%;
  max-width: 400px;
`

export const NotFoundHeading = styled.h1`
  font-family: 'Roboto';
  font-size: 24px;
  margin-top: 30px;
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#1e293b')};
`

export const NotFoundDescription = styled.p`
  font-family: 'Roboto';
  font-size: 16px;
  color: ${props => (props.isDarkTheme ? '#94a3b8' : '#475569')};
`
