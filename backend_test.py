import requests
import sys
import json
from datetime import datetime

class GRGSBakeryAPITester:
    def __init__(self, base_url="https://grgs-bakery-web.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name} - PASSED")
        else:
            print(f"❌ {name} - FAILED: {details}")
        
        self.test_results.append({
            "test": name,
            "success": success,
            "details": details
        })

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=10)

            success = response.status_code == expected_status
            details = f"Status: {response.status_code}, Expected: {expected_status}"
            
            if success and response.status_code < 400:
                try:
                    response_data = response.json()
                    details += f", Response: {json.dumps(response_data, indent=2)[:200]}..."
                except:
                    details += f", Response: {response.text[:100]}..."
            else:
                details += f", Error: {response.text[:200]}"

            self.log_test(name, success, details)
            return success, response.json() if success and response.status_code < 400 else {}

        except Exception as e:
            self.log_test(name, False, f"Exception: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test API root endpoint"""
        return self.run_test("API Root", "GET", "", 200)

    def test_menu_endpoints(self):
        """Test all menu-related endpoints"""
        print("\n🍰 Testing Menu Endpoints...")
        
        # Test get all menu items
        success, menu_data = self.run_test("Get All Menu Items", "GET", "menu", 200)
        
        # Test get featured items
        self.run_test("Get Featured Items", "GET", "menu/featured", 200)
        
        # Test get bestsellers
        self.run_test("Get Bestsellers", "GET", "menu/bestsellers", 200)
        
        # Test category filter
        self.run_test("Get Menu by Category", "GET", "menu?category=Cakes", 200)
        
        # Test create menu item
        test_item = {
            "name": "Test Chocolate Cake",
            "category": "Cakes",
            "description": "Delicious test chocolate cake",
            "price": 1500.0,
            "image_url": "https://example.com/test-cake.jpg",
            "is_featured": True,
            "is_bestseller": False
        }
        self.run_test("Create Menu Item", "POST", "menu", 201, test_item)

    def test_testimonials_endpoints(self):
        """Test testimonials endpoints"""
        print("\n⭐ Testing Testimonials Endpoints...")
        
        # Test get testimonials
        self.run_test("Get Testimonials", "GET", "testimonials", 200)
        
        # Test create testimonial
        test_testimonial = {
            "name": "Test Customer",
            "rating": 5,
            "comment": "Amazing cakes! Highly recommended."
        }
        self.run_test("Create Testimonial", "POST", "testimonials", 201, test_testimonial)

    def test_orders_endpoints(self):
        """Test orders endpoints"""
        print("\n📋 Testing Orders Endpoints...")
        
        # Test get orders
        self.run_test("Get Orders", "GET", "orders", 200)
        
        # Test create order
        test_order = {
            "name": "Test Customer",
            "phone": "+977 9841234567",
            "whatsapp": "+977 9841234567",
            "delivery_date": "2025-02-15",
            "cake_size": "Medium (2 kg)",
            "flavor": "Chocolate",
            "message": "Happy Birthday!",
            "special_instructions": "Please make it extra sweet"
        }
        self.run_test("Create Order", "POST", "orders", 201, test_order)

    def test_contact_endpoints(self):
        """Test contact endpoints"""
        print("\n📞 Testing Contact Endpoints...")
        
        # Test create contact message
        test_contact = {
            "name": "Test Customer",
            "email": "test@example.com",
            "phone": "+977 9841234567",
            "message": "I would like to inquire about custom cake orders."
        }
        self.run_test("Create Contact Message", "POST", "contact", 201, test_contact)

    def test_data_validation(self):
        """Test data validation and error handling"""
        print("\n🔍 Testing Data Validation...")
        
        # Test invalid order data
        invalid_order = {
            "name": "",  # Empty name
            "phone": "invalid-phone",
            "whatsapp": "",
            "delivery_date": "invalid-date",
            "cake_size": "",
            "flavor": ""
        }
        self.run_test("Invalid Order Data", "POST", "orders", 422, invalid_order)
        
        # Test invalid contact data
        invalid_contact = {
            "name": "",
            "email": "invalid-email",
            "phone": "",
            "message": ""
        }
        self.run_test("Invalid Contact Data", "POST", "contact", 422, invalid_contact)

    def run_all_tests(self):
        """Run all API tests"""
        print("🚀 Starting GRGS Bakery API Tests...")
        print(f"Testing against: {self.base_url}")
        print("=" * 50)
        
        # Test API root
        print("\n🏠 Testing API Root...")
        self.test_root_endpoint()
        
        # Test all endpoints
        self.test_menu_endpoints()
        self.test_testimonials_endpoints()
        self.test_orders_endpoints()
        self.test_contact_endpoints()
        self.test_data_validation()
        
        # Print summary
        print("\n" + "=" * 50)
        print(f"📊 Test Summary: {self.tests_passed}/{self.tests_run} tests passed")
        success_rate = (self.tests_passed / self.tests_run * 100) if self.tests_run > 0 else 0
        print(f"Success Rate: {success_rate:.1f}%")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed!")
            return 0
        else:
            print("⚠️  Some tests failed. Check the details above.")
            return 1

def main():
    tester = GRGSBakeryAPITester()
    return tester.run_all_tests()

if __name__ == "__main__":
    sys.exit(main())