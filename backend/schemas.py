from pydantic import BaseModel


class LoginRequest(BaseModel):
    email: str
    password: str


class StudentCreate(BaseModel):
    name: str
    email: str
    age: int


class StudentResponse(BaseModel):
    id: int
    name: str
    email: str
    age: int

    class Config:
        from_attributes = True


class UserCreate(BaseModel):
    email: str
    password: str
