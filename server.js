import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors'; 

const app = express();
const port = process.env.PORT || 3000;


app.use(bodyParser.json());
app.use(cors());
app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;

        if (!Array.isArray(data)) {
            return res.status(400).json({ is_success: false, error: "Invalid input: 'data' must be an array." });
        }

        const odd_numbers = [];
        const even_numbers = [];
        const alphabets = [];
        const special_characters = [];
        let sum = 0;
        let alphabet_chars = '';

        data.forEach(item => {
            if (typeof item === 'string' && /^[a-zA-Z]+$/.test(item)) {
                alphabets.push(item.toUpperCase());
                alphabet_chars += item;
            } else if (!isNaN(parseFloat(item)) && isFinite(item)) {
                const num = Number(item);
                if (num % 2 === 0) {
                    even_numbers.push(String(num));
                } else {
                    odd_numbers.push(String(num));
                }
                sum += num;
            } else if (typeof item === 'string') {
          
                special_characters.push(item);
            }
        });

        let concat_string = '';
        const reversed_alphabets = alphabet_chars.split('').reverse().join('');
        for (let i = 0; i < reversed_alphabets.length; i++) {
            if (i % 2 === 0) {
                concat_string += reversed_alphabets[i].toUpperCase();
            } else {
                concat_string += reversed_alphabets[i].toLowerCase();
            }
        }


        const full_name = "utkarsh_raj";
        const dob_ddmmyyyy = "24062004";
        const user_id = `${full_name}_${dob_ddmmyyyy}`;

        const response = {
            is_success: true,
            user_id: user_id,
            email: "raj.22bce7542@vitstudent.ac.in",
            roll_number: "22bce7542",
            odd_numbers: odd_numbers,
            even_numbers: even_numbers,
            alphabets: alphabets,
            special_characters: special_characters,
            sum: String(sum),
            concat_string: concat_string
        };

        res.status(200).json(response);

    } catch (error) {
        // Graceful error handling
        res.status(500).json({ is_success: false, error: error.message });
    }
});

// A simple GET route for health checks or testing
app.get('/', (req, res) => {
    res.send('API is running. Use POST /bfhl to submit data.');
});


app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});