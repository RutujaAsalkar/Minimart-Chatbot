from django.shortcuts import render
from django.http import JsonResponse

def chatbot_page(request):
    return render(request, 'chatbot/chatbot.html')

def chatbot_response(request):
    user_msg = request.GET.get('message', '').lower()

    reply = "Sorry, I didn't understand that."

    if 'hello' in user_msg or 'hi' in user_msg:
        reply = "Hello 👋 Welcome to MiniMart!"
    elif 'grocery' in user_msg:
        reply = "We have Rice, Oil, Sugar, Vegetables 🛒"
    elif 'electronics' in user_msg:
        reply = "Mobiles, Laptops, Headphones available ⚡"
    elif 'order' in user_msg:
        reply = "You can check your order in My Orders section 📦"

    return JsonResponse({'reply': reply})
