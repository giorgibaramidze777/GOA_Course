#დავალება 1 — Person
#შექმენი person dictionary შემდეგი მონაცემებით:
#- name: "Giorgi"
#- surname: "Beridze"
#- age: 16
#- city: "Tbilisi"
#  1. დაბეჭდე ასაკი .get() მეთოდით.
#  2. შეცვალე ასაკი 17-ით.
#  3. წაშალე city.
#  4. დაბეჭდე ყველა key და value ცალ-ცალკე.

person = {
    'name': 'Giorgi',
    'surname': 'Beridze',
    'age': '16',
    'city': 'Tbilisi'
}

print(person.get('age'))

person['age'] = '17'

print(person['age'])

del person['age']

print(person.items())

#დავალება 2 — Student
#შექმენი student dictionary:
#  student = {
#      'name': 'Nika',
#      'grade': 10,
#      'subject': 'Python',
#      'score': 95
#  }
#  
#  1. დაბეჭდე ყველა key .keys() მეთოდით.
#  2. დაბეჭდე ყველა value .values() მეთოდით.
#  3. for ციკლით გამოიტანე ყველა key და value.
#  4. შეცვალე score 100-ით.

student = {
    'name': 'Nika',
    'grade': 10,
    'subject': 'Python',
    'score': 95
}

print(student.keys())
print(student.values())

for [key, value] in student.items():
    print('key:', key)
    print('value:', value)

student['score'] = 100
print(student.items())


#დავალება 3 — Shopping
#შექმენი shopping_cart dictionary:
#  shopping_cart = {
#      'apple': 3,
#      'banana': 5,
#      'orange': 2
#  }
#  1. დაბეჭდე რამდენი ცალი ბანანია.
#  2. დაამატე grape: 4.
#  3. შეცვალე ვაშლების რაოდენობა 6-ით.
#  4. წაშალე ფორთოხალი.
#  5. დაბეჭდე საბოლოო dictionary.

shopping_cart = {
    'apple': 3,
    'banana': 5,
    'orange': 2               
}

print(shopping_cart['banana'])

shopping_cart['grape'] = 4
print(shopping_cart['grape'])

shopping_cart['apple'] = 6
print(shopping_cart['apple'])

del shopping_cart['orange']

print(shopping_cart)

#დავალება 4 — Dictionary Loop
#შექმენი dictionary:
#  games = {
#      'GTA 5': 60,
#      'Minecraft': 30,
#      'Elden Ring': 80,
#      'Subnautica': 40
#  }
#  1. .items() მეთოდის გამოყენებით გადაუარე dictionary-ს.
#  2. დაბეჭდე თითოეული თამაშის სახელი და ფასი.
#  3. დათვალე თამაშების ფასების ჯამი.

games = {
    'GTA 5': 60,
    'Minecraft': 30,
    'Elden Ring': 80,
    'Subnautica': 40
}

count = 0

for [key, value] in games.items():
    print(f'name: {key}, price: ${value}')
    count += value
print(count)

#დავალება 5 — Clear
#შექმენი computer dictionary:
#  computer = {
#      'CPU': 'Intel i5',
#      'GPU': 'RX 6600 XT',
#      'RAM': '16GB',
#      'Storage': '1TB'
#  }
#  1. დაბეჭდე ყველა key.
#  2. დაბეჭდე ყველა value.
#  3. შეცვალე GPU-ის მნიშვნელობა RTX 4060-ით.
#  4. წაშალე RAM.
#  5. დაბეჭდე dictionary.
#  6. გამოიყენე .clear() და კვლავ დაბეჭდე dictionary.

computer = {
    'CPU': 'Intel i5',
    'GPU': 'RX 6600 XT',
    'RAM': '16GB',
    'Storage': '1TB'
}

print(computer.keys())

print(computer.values())

computer['GPU'] = 'RTX 4060'

del computer['RAM']

print(computer)

computer.clear()

print(computer)