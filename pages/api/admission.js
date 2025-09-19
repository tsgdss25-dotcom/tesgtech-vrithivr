export default async function handler(req, res) {
    if (req.method === 'POST') {
      //const formData = req.body;
  
      // Process admission form (e.g., save to database, send an email)
      try {
        // Your logic to handle form data (save to DB, send confirmation email, etc.)
        res.status(200).json({ message: 'Admission details received successfully' });
      } catch (error) {
        res.status(500).json({ message: error });
      }
    } else {
      res.status(405).json({ message: 'Method Not Allowed' });
    }
  }
  