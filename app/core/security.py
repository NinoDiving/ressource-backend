from passlib.context import CryptContext
# A retirer des dépendances quand le système d'authentification sera en place

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(password: str):
    return pwd_context.hash(password)