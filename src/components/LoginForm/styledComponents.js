import styled from 'styled-components'

export const LoginContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #ffffff;
`

export const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  padding: 48px;
  width: 100%;
  max-width: 450px;
  box-shadow: 0px 8px 40px rgba(0, 0, 0, 0.08);
  border-radius: 8px;
`

export const LogoImage = styled.img`
  width: 150px;
  align-self: center;
  margin-bottom: 30px;
`

export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: 20px;
`

export const Label = styled.label`
  font-size: 12px;
  font-weight: bold;
  color: #7e858e;
  margin-bottom: 5px;
`

export const Input = styled.input`
  height: 40px;
  border: 1px solid #cbd5e1;
  border-radius: 2px;
  padding-left: 15px;
  outline: none;
  font-size: 14px;
`

export const CheckboxContainer = styled.div`
  display: flex;
  align-items: center;
  margin-top: 15px;
`

export const CheckboxInput = styled.input`
  width: 18px;
  height: 18px;
  margin-right: 8px;
  cursor: pointer;
`

export const ShowPassword = styled.label`
  font-size: 14px;
  color: #1e293b;
  cursor: pointer;
  margin-left: 5px;
`

export const LoginButton = styled.button`
  background-color: #3b82f6;
  color: #ffffff;
  height: 40px;
  border: none;
  border-radius: 8px;
  margin-top: 25px;
  font-weight: bold;
  cursor: pointer;
  outline: none;
`

export const ErrorMessage = styled.p`
  color: #ff0b37;
  font-size: 12px;
  margin-top: 8px;
  font-family: 'Roboto';
`
