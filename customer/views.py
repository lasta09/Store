from django.shortcuts import render

# Create your views here.
def home(request):
    return render(request,'base.html')


def login(request):
    return render(request,'login.html')


def index(request):
    return render(request,'main.html')

def shop(request):
    return render(request,'shop.html')

def hotel(request):
    return render(request,'hotel.html')

def dasshboard(request):
    return render(request,'dasshboard.html')