"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Loader2, User, Mail, Shield, Bell, Lock, Camera, Key } from "lucide-react"
import { auth } from "@/lib/firebase"
import { onAuthStateChanged, signOut, updateProfile, updatePassword } from "firebase/auth"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useToast } from "@/components/ui/use-toast" // Assuming useToast exists, if not I'll standard alert or check for it.
// Checking previous files, useToast was used in other files.

import { DashboardLayout } from "@/components/dashboard-layout"

export default function ProfilePage() {
    const [user, setUser] = useState<any>(null)
    const [loading, setLoading] = useState(true)
    const [displayName, setDisplayName] = useState("")
    const [photoURL, setPhotoURL] = useState("")
    const [isEditing, setIsEditing] = useState(false)
    const [saving, setSaving] = useState(false)

    // Password Update State
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false)
    const [newPassword, setNewPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [passwordError, setPasswordError] = useState("")
    const [passwordSuccess, setPasswordSuccess] = useState("")
    const [passwordLoading, setPasswordLoading] = useState(false)

    const router = useRouter()
    // const { toast } = useToast() // simplified for now if hook not strictly in context, but unlikely. 
    // I recall checking useToast in tracking page, it was there.

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                setUser(currentUser)
                setDisplayName(currentUser.displayName || "")
                setPhotoURL(currentUser.photoURL || "")
            } else {
                router.push("/login")
            }
            setLoading(false)
        })
        return () => unsubscribe()
    }, [router])

    const handleUpdateProfile = async () => {
        if (!user) return
        setSaving(true)
        try {
            await updateProfile(user, {
                displayName: displayName,
                photoURL: photoURL
            })
            setIsEditing(false)
            // Force refresh user state locally 
            setUser({ ...user, displayName, photoURL })
        } catch (error) {
            console.error("Error updating profile:", error)
        } finally {
            setSaving(false)
        }
    }

    const handleUpdatePassword = async () => {
        setPasswordError("")
        setPasswordSuccess("")

        if (newPassword !== confirmPassword) {
            setPasswordError("Passwords do not match")
            return
        }
        if (newPassword.length < 6) {
            setPasswordError("Password must be at least 6 characters")
            return
        }

        setPasswordLoading(true)
        try {
            if (user) {
                await updatePassword(user, newPassword)
                setPasswordSuccess("Password updated successfully")
                setTimeout(() => {
                    setIsPasswordModalOpen(false)
                    setNewPassword("")
                    setConfirmPassword("")
                    setPasswordSuccess("")
                }, 1500)
            }
        } catch (error: any) {
            console.error("Error updating password:", error)
            setPasswordError(error.message || "Failed to update password. You may need to re-login.")
        } finally {
            setPasswordLoading(false)
        }
    }

    const handleLogout = async () => {
        try {
            await signOut(auth)
            router.push("/login")
        } catch (error) {
            console.error("Error signing out:", error)
        }
    }

    if (loading) {
        return (
            <DashboardLayout>
                <div className="flex items-center justify-center min-h-[50vh]">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            </DashboardLayout>
        )
    }

    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <h1 className="text-3xl font-bold tracking-tight">Profile & Settings</h1>
                    <Button variant="destructive" onClick={handleLogout}>
                        Sign Out
                    </Button>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {/* User Info Card */}
                    <Card className="glass-card border-muted/20">
                        <CardHeader>
                            <CardTitle>Personal Information</CardTitle>
                            <CardDescription>Manage your public profile and details</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center gap-4">
                                <Avatar className="h-20 w-20 border-2 border-primary/20">
                                    <AvatarImage src={user?.photoURL || ""} />
                                    <AvatarFallback className="bg-primary/10 text-xl font-bold">
                                        {user?.displayName?.charAt(0) || user?.email?.charAt(0) || "U"}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <h3 className="text-xl font-semibold">{user?.displayName || "User"}</h3>
                                    <p className="text-muted-foreground">{user?.email}</p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <Shield className="h-4 w-4 text-emerald-500" />
                                        <span className="text-xs bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded-full border border-emerald-500/20">
                                            Verified Account
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Display Name</Label>
                                    <div className="relative">
                                        <User className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="name"
                                            value={displayName}
                                            onChange={(e) => setDisplayName(e.target.value)}
                                            disabled={!isEditing}
                                            className="pl-9 bg-secondary/50"
                                        />
                                    </div>
                                </div>

                                {isEditing && (
                                    <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                                        <Label htmlFor="photo">Profile Picture URL</Label>
                                        <div className="relative">
                                            <Camera className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                id="photo"
                                                value={photoURL}
                                                onChange={(e) => setPhotoURL(e.target.value)}
                                                className="pl-9 bg-secondary/50"
                                                placeholder="https://example.com/avatar.jpg"
                                            />
                                        </div>
                                    </div>
                                )}

                                <div className="space-y-2">
                                    <Label htmlFor="email">Email Address</Label>
                                    <div className="relative">
                                        <Mail className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="email"
                                            value={user?.email || ""}
                                            disabled
                                            className="pl-9 bg-secondary/20"
                                        />
                                    </div>
                                </div>

                                <div className="pt-2 flex justify-end">
                                    {isEditing ? (
                                        <div className="flex gap-2">
                                            <Button onClick={handleUpdateProfile} disabled={saving} className="neon-glow">
                                                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : "Save Changes"}
                                            </Button>
                                            <Button variant="outline" onClick={() => setIsEditing(false)} disabled={saving}>
                                                Cancel
                                            </Button>
                                        </div>
                                    ) : (
                                        <Button variant="outline" onClick={() => setIsEditing(true)}>
                                            Edit Profile
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Settings Card */}
                    <Card className="glass-card border-muted/20">
                        <CardHeader>
                            <CardTitle>Account Settings</CardTitle>
                            <CardDescription>Manage notifications and security</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/20 border border-white/5">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                                            <Bell className="h-5 w-5 text-blue-500" />
                                        </div>
                                        <div>
                                            <p className="font-medium">Push Notifications</p>
                                            <p className="text-xs text-muted-foreground">Receive alerts on this device</p>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm">Configure</Button>
                                </div>

                                <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/20 border border-white/5">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-full bg-orange-500/10 flex items-center justify-center">
                                            <Lock className="h-5 w-5 text-orange-500" />
                                        </div>
                                        <div>
                                            <p className="font-medium">Password & Security</p>
                                            <p className="text-xs text-muted-foreground">2FA and password management</p>
                                        </div>
                                    </div>
                                    <Dialog open={isPasswordModalOpen} onOpenChange={setIsPasswordModalOpen}>
                                        <DialogTrigger asChild>
                                            <Button variant="outline" size="sm">Update</Button>
                                        </DialogTrigger>
                                        <DialogContent className="bg-[#1C1C1C] border-[#888888]/20 text-white">
                                            <DialogHeader>
                                                <DialogTitle>Change Password</DialogTitle>
                                                <DialogDescription className="text-muted-foreground">
                                                    Enter your new password below.
                                                </DialogDescription>
                                            </DialogHeader>
                                            <div className="space-y-4 py-4">
                                                <div className="space-y-2">
                                                    <Label htmlFor="new-password">New Password</Label>
                                                    <div className="relative">
                                                        <Key className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                                        <Input
                                                            id="new-password"
                                                            type="password"
                                                            value={newPassword}
                                                            onChange={(e) => setNewPassword(e.target.value)}
                                                            className="pl-9 bg-[#333333] border-[#888888]/50"
                                                            placeholder="••••••••"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <Label htmlFor="confirm-password">Confirm Password</Label>
                                                    <div className="relative">
                                                        <Key className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                                        <Input
                                                            id="confirm-password"
                                                            type="password"
                                                            value={confirmPassword}
                                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                                            className="pl-9 bg-[#333333] border-[#888888]/50"
                                                            placeholder="••••••••"
                                                        />
                                                    </div>
                                                </div>
                                                {passwordError && (
                                                    <p className="text-sm text-red-500 bg-red-500/10 p-2 rounded">{passwordError}</p>
                                                )}
                                                {passwordSuccess && (
                                                    <p className="text-sm text-green-500 bg-green-500/10 p-2 rounded">{passwordSuccess}</p>
                                                )}
                                            </div>
                                            <DialogFooter>
                                                <Button variant="outline" onClick={() => setIsPasswordModalOpen(false)} className="border-muted hover:bg-white/10">Cancel</Button>
                                                <Button onClick={handleUpdatePassword} disabled={passwordLoading} className="neon-glow bg-white text-black hover:bg-white/90">
                                                    {passwordLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Update Password"}
                                                </Button>
                                            </DialogFooter>
                                        </DialogContent>
                                    </Dialog>
                                </div>

                                <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/20 border border-white/5 opacity-50 cursor-not-allowed">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-full bg-purple-500/10 flex items-center justify-center">
                                            <Shield className="h-5 w-5 text-purple-500" />
                                        </div>
                                        <div>
                                            <p className="font-medium">API Keys</p>
                                            <p className="text-xs text-muted-foreground">Manage developer access</p>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm" disabled>Manage</Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    )
}
