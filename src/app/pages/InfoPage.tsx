import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { TopNavbar } from '../components/TopNavbar';
import { Footer } from '../components/Footer';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { restaurants } from '../data/mockData';

const pageContent: Record<string, { title: string; content: string[] }> = {
  about: {
    title: 'About Us',
    content: [
      'OrderOops is your trusted food delivery partner, committed to bringing delicious meals from the best restaurants right to your doorstep.',
      'Founded in 2024, we\'ve grown to serve thousands of happy customers across multiple cities. Our mission is simple: make food ordering easy, fast, and delightful.',
      'We partner with the finest restaurants in your area to ensure you get authentic, high-quality food delivered fresh and hot.',
      'Our team works around the clock to ensure your food arrives on time, every time. We believe in quality, convenience, and customer satisfaction.',
    ],
  },
  restaurants: {
    title: 'Registered Restaurants',
    content: [
      'We work with the best restaurants in town to bring you amazing food. Here are some of our trusted partners:',
      '',
      '🍕 Pizza Paradise - Authentic Italian pizzas',
      '🍕 Desi Pizza House - Indian fusion pizzas',
      '🍔 Burger King Station - Gourmet burgers',
      '🥗 Green Bites Cafe - Healthy options',
      '🍰 Sweet Delights Bakery - Desserts and cakes',
      '🥤 Juice Junction - Fresh juices and smoothies',
      '🥤 Beverage Bar - Drinks and beverages',
      '☕ Chai Point - Premium teas',
      '🍛 Spice Route - North Indian cuisine',
      '🍛 Biryani House - Authentic biryanis',
      '🍛 South Spice - South Indian delicacies',
      '🥡 Wok & Roll - Chinese favorites',
      '🥡 Dragon Wok - Pan-Asian cuisine',
      '🍝 Bella Italia - Italian classics',
      '🍝 Pasta Palace - Fresh pasta',
      '🌮 Taco Fiesta - Mexican street food',
      '🌮 Mexican Grill - Authentic Mexican',
      '',
      'Want to partner with us? Contact our business team at partners@orderoops.com',
    ],
  },
  contact: {
    title: 'Contact Us',
    content: [
      'We\'d love to hear from you!',
      '',
      '📧 Email: support@orderoops.com',
      '📞 Phone: 1800-123-4567',
      '🕐 Customer Support: Available 24/7',
      '💼 Business Inquiries: partners@orderoops.com',
      '',
      'Head Office:',
      '123 Food Street, Gourmet District',
      'Mumbai, Maharashtra 400001',
      'India',
      '',
      'For any complaints or feedback, please reach out to us. We value your input and strive to improve our service every day.',
    ],
  },
  careers: {
    title: 'Careers',
    content: [
      'Join our growing team and help us revolutionize food delivery!',
      '',
      'We\'re always looking for talented individuals who are passionate about food and technology.',
      '',
      'Current Openings:',
      '',
      '💻 Software Engineers',
      '🏍️ Delivery Partners',
      '📞 Customer Support Representatives',
      '📱 Marketing Specialists',
      '🍳 Restaurant Partnership Managers',
      '📊 Data Analysts',
      '',
      'Why Join Us?',
      '✓ Competitive salaries',
      '✓ Flexible work hours',
      '✓ Health insurance',
      '✓ Learning and development opportunities',
      '✓ Free meals',
      '',
      'Send your resume to careers@orderoops.com',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    content: [
      'Last updated: March 13, 2026',
      '',
      'By using OrderOops, you agree to the following terms and conditions:',
      '',
      '1. Order Accuracy',
      'Please ensure your order details and delivery address are correct before placing an order. We are not responsible for delays or non-delivery due to incorrect information.',
      '',
      '2. Delivery Time',
      'Estimated delivery times are approximate and may vary based on restaurant preparation time, traffic conditions, and weather.',
      '',
      '3. Payment',
      'All prices are in Indian Rupees (₹). Payment must be made before order confirmation. We accept all major payment methods.',
      '',
      '4. Cancellation',
      'Orders can be cancelled within 5 minutes of placing. After that, cancellation charges may apply if food preparation has started.',
      '',
      '5. Refunds',
      'Refunds will be processed within 5-7 business days for eligible cancellations. Please refer to our Refund Policy for more details.',
      '',
      '6. User Conduct',
      'Users must not misuse the platform or engage in fraudulent activities. We reserve the right to suspend or terminate accounts that violate our policies.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    content: [
      'Last updated: March 13, 2026',
      '',
      'Your privacy is important to us. This policy outlines how we collect, use, and protect your information:',
      '',
      '1. Information Collection',
      'We collect your name, phone number, email, and delivery address to process orders. We may also collect payment information through secure third-party processors.',
      '',
      '2. Data Usage',
      'Your information is used solely for order processing, delivery, customer support, and improving our services.',
      '',
      '3. Data Protection',
      'We use industry-standard encryption to protect your personal information. All data is stored securely on protected servers.',
      '',
      '4. Third-Party Sharing',
      'We do not sell your personal information to third parties. We only share necessary information with restaurant partners and delivery personnel to fulfill your orders.',
      '',
      '5. Cookies',
      'We use cookies to improve your browsing experience and remember your preferences.',
      '',
      '6. Your Rights',
      'You have the right to access, modify, or delete your personal information at any time. Contact us at privacy@orderoops.com for any privacy-related requests.',
    ],
  },
  refund: {
    title: 'Refund Policy',
    content: [
      'We want you to be completely satisfied with your order.',
      '',
      'Refund Eligibility:',
      '',
      '✓ Wrong order delivered',
      '✓ Poor quality food',
      '✓ Significant delay beyond estimated time (more than 30 minutes)',
      '✓ Order cancelled by restaurant',
      '✓ Missing items from your order',
      '',
      'How to Request a Refund:',
      '',
      '1. Contact customer support within 24 hours of delivery',
      '2. Provide your order ID and reason for refund',
      '3. Our team will review your request',
      '4. Eligible refunds will be processed within 5-7 business days',
      '',
      'Important Notes:',
      '',
      '• Refunds are not available for cancellations after food preparation has started',
      '• Partial refunds may be issued for missing items',
      '• Refunds will be credited to the original payment method',
      '• For cash on delivery orders, refunds will be processed via bank transfer',
      '',
      'For any refund-related queries, contact us at support@orderoops.com',
    ],
  },
};

export function InfoPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  // Extract page name from pathname
  const pathname = location.pathname.replace('/', '');
  const pageName = pathname || 'about';
  
  const content = pageContent[pageName] || pageContent.about;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <TopNavbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      
      <main className="flex-1">
        {/* Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/')}
                className="text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back to Home
              </Button>
              <h1 className="text-2xl font-bold text-gray-900">{content.title}</h1>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-20">
          <Card>
            <CardContent className="p-8">
              <div className="prose prose-gray max-w-none">
                {content.content.map((paragraph, index) => (
                  <p key={index} className="text-gray-700 mb-4 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
