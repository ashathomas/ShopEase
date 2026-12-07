exports.sendContact = async (req, res) => {
  const { name, email, message } = req.body;
  if (!name?.trim() || !email?.trim() || !message?.trim()) return res.status(400).json({ message: 'All contact fields are required' });
  // Demo endpoint: connect an email service to deliver messages in production.
  res.status(201).json({ message: 'Your message has been received. Thank you!' });
};
