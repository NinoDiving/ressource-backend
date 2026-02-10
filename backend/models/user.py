from django.db import models

class User(models.model):
    __mail = models.CharField(max_length=200)
    __username = models.CharField(max_length=50)

    def get_mail(self):
        return self.__mail
    
    def set_mail(self, mail: str):
        self.__mail = mail
        return self

    def get_username(self):
        return self.__username
    
    def set_username(self, username: str):
        self.__username = username
        return self
    
    class Meta:
        abstract = True