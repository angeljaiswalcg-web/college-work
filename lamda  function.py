#1
result = lambda a,b:a+b
print(result(5,6))
#2
result = lambda a:a**2
print(result(5))
#3
result = lambda a:a**3
print(result(5))
#4
result = lambda a: "Even" if a%2==0 else "Odd"
print(result(5))
#5
result=  lambda a,b: "a is greater" if a>b else "b is greater"
print(result(42,32))
#6
to_fahrenheit = lambda celsius: (celsius * 9/5) + 32
print(to_fahrenheit(25))   # 77.0
#7
count_characters = lambda string: len(string)
print(count_characters("Hello, World!"))  # 13
#8
uppercase_string = lambda string: string.upper()
print(uppercase_string("hello world"))  # "HELLO WORLD"
#9
last_character = lambda string: string[-1]
print(last_character("Python"))  # "n"  
#10
final_price=lambda price,discount: price-(price*discount/100)
print(final_price(1000, 10))  # 900.0