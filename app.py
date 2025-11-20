from flask import Flask, render_template, request, session, redirect
import requests
import re

app = Flask(__name__)
app.secret_key = 'mrgerwing'

# The function that calls LLM Model, returning LLM Output. Takes in STR Obj with prompt and model (Function from MLVoca Documentation)
def generate_text(prompt: str, model: str = "deepseek-r1:1.5b") -> str:
    url = "https://mlvoca.com/api/generate"
    response = requests.post(url, json={
        "model": model,
        "prompt": prompt,
        "stream": False
    }, verify=False)
    #Make it send error message if the response is not 200
    response.raise_for_status()
    #Debugging
    print(response.json())
    return response.json()["response"]

#Parse function to extract critical info from the LLM output
def parse_flashcards(text: str) -> list:
    #Note, I had to use AI to make the regex code in this function.
    flashcards = []
    invalid_terms = {'term', 'definition', 'terms', 'definitions', 'concept', 'concepts'}
    
    for line in text.strip().split('\n'):
        line = line.strip()
        if not line or line.lower().startswith(('create', 'flashcard', 'example', 'format', 'important', 'each')):
            continue
        
        # Match pattern: term: definition (with optional numbering)
        match = re.match(r'^(?:\d+[\.\)]\s*)?(.+?)[:：]\s*(.+)$', line, re.IGNORECASE)
        if match:
            term = match.group(1).strip()
            definition = match.group(2).strip()
            
            term_lower = term.lower()
            if (term_lower not in invalid_terms and 
                len(term) > 2 and len(definition) > 10 and
                not term.startswith('[') and not definition.startswith('[')):
                flashcards.append({'term': term, 'definition': definition})
    
    return flashcards

#Utilise previous generate_text func. to generate flashcareds
def generate_flashcards(topic: str, num_flashcards: int = 5) -> list:
    """Generate flashcards for a given topic"""
    prompt = f"""Create {num_flashcards} flashcards about {topic}.
Format: [concept name]: [explanation]
One flashcard per line.
Example:
Photosynthesis: The process by which plants convert sunlight into energy
Chlorophyll: The green pigment in plants that captures light energy

Now create {num_flashcards} flashcards about {topic}:"""

    response_text = generate_text(prompt)
    #Parse the flashcards from the response
    flashcards = parse_flashcards(response_text)
    #Return required number of flashcards in case LLM generated extra
    return flashcards[:num_flashcards]

@app.route('/', methods=['GET', 'POST'])
def index():
    flashcards = []
    if request.method == 'POST':
        topic = request.form.get('topic')
        numberflashcards = request.form.get("numberflashcards", "5")
        num_cards = int(numberflashcards)
        flashcards = generate_flashcards(topic, num_flashcards=num_cards)
        session['flashcards'] = flashcards
    return render_template('start.html', flashcards=flashcards)

@app.route('/study')
def study():
    flashcards = session.get('flashcards', [])
    if not flashcards:
        return redirect('/')
    return render_template('study.html', flashcards=flashcards)


if __name__ == '__main__':
    app.run(debug=True)

