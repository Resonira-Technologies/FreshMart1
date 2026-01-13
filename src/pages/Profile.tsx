import { useState } from 'react';
import { useAuth, Address } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { User, MapPin, LogOut, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
    const { user, logout, updateUser } = useAuth();
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(false);
    const [newAddress, setNewAddress] = useState<Partial<Address>>({
        type: 'Home',
        name: '',
        line1: '',
        city: '',
        state: '',
        zip: '',
        mobile: ''
    });
    const [showAddressForm, setShowAddressForm] = useState(false);

    if (!user) {
        navigate('/auth');
        return null;
    }

    const handleLogout = () => {
        logout();
        navigate('/');
        toast.success('Logged out successfully');
    };

    const handleSaveProfile = (e: React.FormEvent) => {
        e.preventDefault();
        setIsEditing(false);
        toast.success('Profile updated successfully');
    };

    const handleAddAddress = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newAddress.line1 || !newAddress.city || !newAddress.zip) {
            toast.error('Please fill required fields');
            return;
        }

        const address: Address = {
            id: Date.now().toString(),
            type: newAddress.type as 'Home' | 'Work' | 'Other',
            name: newAddress.name || user.name,
            line1: newAddress.line1 || '',
            city: newAddress.city || '',
            state: newAddress.state || '',
            zip: newAddress.zip || '',
            mobile: newAddress.mobile || user.mobile || ''
        };

        updateUser({ addresses: [...user.addresses, address] });
        setShowAddressForm(false);
        setNewAddress({ type: 'Home', name: '', line1: '', city: '', state: '', zip: '', mobile: '' });
        toast.success('Address added successfully');
    };

    const deleteAddress = (id: string) => {
        updateUser({ addresses: user.addresses.filter(a => a.id !== id) });
        toast.success('Address removed');
    };

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Header searchQuery="" setSearchQuery={() => { }} />

            <main className="flex-1 container mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Sidebar */}
                    <div className="w-full md:w-64 space-y-4">
                        <div className="bg-card border border-border rounded-xl p-6 text-center">
                            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                <User className="w-10 h-10 text-primary" />
                            </div>
                            <h2 className="font-bold text-xl">{user.name}</h2>
                            <p className="text-muted-foreground text-sm">{user.email}</p>
                        </div>

                        <div className="bg-card border border-border rounded-xl overflow-hidden">
                            <button
                                className="w-full flex items-center gap-3 px-6 py-4 hover:bg-muted/50 transition-colors text-left"
                                onClick={() => setShowAddressForm(false)}
                            >
                                <User className="w-5 h-5 text-muted-foreground" />
                                <span>Personal Details</span>
                            </button>
                            <button
                                className="w-full flex items-center gap-3 px-6 py-4 hover:bg-muted/50 transition-colors text-left"
                                onClick={() => setShowAddressForm(false)} // Simply showing addresses list
                            >
                                <MapPin className="w-5 h-5 text-muted-foreground" />
                                <span>Addresses</span>
                            </button>
                            <button
                                className="w-full flex items-center gap-3 px-6 py-4 hover:bg-destructive/10 text-destructive transition-colors text-left border-t border-border"
                                onClick={handleLogout}
                            >
                                <LogOut className="w-5 h-5" />
                                <span>Logout</span>
                            </button>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 space-y-6">
                        {/* Personal Info */}
                        <div className="bg-card border border-border rounded-xl p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="font-display text-xl font-bold">Personal Information</h3>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setIsEditing(!isEditing)}
                                >
                                    {isEditing ? 'Cancel' : 'Edit Profile'}
                                </Button>
                            </div>

                            <form onSubmit={handleSaveProfile} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label>Full Name</Label>
                                    <Input
                                        defaultValue={user.name}
                                        disabled={!isEditing}
                                        onChange={e => updateUser({ name: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Email</Label>
                                    <Input
                                        defaultValue={user.email}
                                        disabled
                                        className="bg-muted"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Mobile Number</Label>
                                    <Input
                                        defaultValue={user.mobile}
                                        disabled={!isEditing}
                                        placeholder="+91 98765 43210"
                                        onChange={e => updateUser({ mobile: e.target.value })}
                                    />
                                </div>
                                {isEditing && (
                                    <div className="col-span-full">
                                        <Button type="submit">Save Changes</Button>
                                    </div>
                                )}
                            </form>
                        </div>

                        {/* Addresses */}
                        <div className="bg-card border border-border rounded-xl p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="font-display text-xl font-bold">Saved Addresses</h3>
                                <Button onClick={() => setShowAddressForm(true)}>
                                    <Plus className="w-4 h-4 mr-2" />
                                    Add New
                                </Button>
                            </div>

                            {showAddressForm && (
                                <div className="mb-8 bg-muted/30 p-4 rounded-lg border border-border animate-fade-in">
                                    <h4 className="font-semibold mb-4">New Address</h4>
                                    <form onSubmit={handleAddAddress} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>Address Type</Label>
                                            <select
                                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                                                value={newAddress.type}
                                                onChange={e => setNewAddress(prev => ({ ...prev, type: e.target.value as any }))}
                                            >
                                                <option value="Home">Home</option>
                                                <option value="Work">Work</option>
                                                <option value="Other">Other</option>
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Full Name</Label>
                                            <Input
                                                placeholder="Receiver's Name"
                                                value={newAddress.name}
                                                onChange={e => setNewAddress(prev => ({ ...prev, name: e.target.value }))}
                                            />
                                        </div>
                                        <div className="col-span-full space-y-2">
                                            <Label>Address Line 1</Label>
                                            <Input
                                                placeholder="House No, Building, Street"
                                                value={newAddress.line1}
                                                onChange={e => setNewAddress(prev => ({ ...prev, line1: e.target.value }))}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>City</Label>
                                            <Input
                                                placeholder="City"
                                                value={newAddress.city}
                                                onChange={e => setNewAddress(prev => ({ ...prev, city: e.target.value }))}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>State</Label>
                                            <Input
                                                placeholder="State"
                                                value={newAddress.state}
                                                onChange={e => setNewAddress(prev => ({ ...prev, state: e.target.value }))}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>ZIP Code</Label>
                                            <Input
                                                placeholder="110001"
                                                value={newAddress.zip}
                                                onChange={e => setNewAddress(prev => ({ ...prev, zip: e.target.value }))}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Mobile</Label>
                                            <Input
                                                placeholder="Mobile Number"
                                                value={newAddress.mobile}
                                                onChange={e => setNewAddress(prev => ({ ...prev, mobile: e.target.value }))}
                                            />
                                        </div>
                                        <div className="col-span-full flex gap-2">
                                            <Button type="submit">Save Address</Button>
                                            <Button type="button" variant="outline" onClick={() => setShowAddressForm(false)}>Cancel</Button>
                                        </div>
                                    </form>
                                </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {user.addresses.length === 0 ? (
                                    <p className="text-muted-foreground col-span-full text-center py-8">
                                        No saved addresses. Add one to checkout faster!
                                    </p>
                                ) : (
                                    user.addresses.map(addr => (
                                        <div key={addr.id} className="border border-border rounded-lg p-4 relative group hover:border-primary transition-colors">
                                            <div className="flex justify-between items-start mb-2">
                                                <span className="bg-secondary text-secondary-foreground text-xs font-bold px-2 py-1 rounded uppercase">
                                                    {addr.type}
                                                </span>
                                                <button
                                                    onClick={() => deleteAddress(addr.id)}
                                                    className="text-muted-foreground hover:text-destructive transition-colors"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                            <h4 className="font-semibold">{addr.name}</h4>
                                            <p className="text-sm text-muted-foreground mt-1">
                                                {addr.line1}, {addr.city}, {addr.state} - {addr.zip}
                                            </p>
                                            <p className="text-sm text-muted-foreground mt-1">
                                                Phone: {addr.mobile}
                                            </p>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
